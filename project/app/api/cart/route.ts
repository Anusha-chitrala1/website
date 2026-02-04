import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import connectDB from '@/lib/mongodb/connection';
import Cart from '@/models/Cart';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    const cartItems = await Cart.find({ userId: session.user.id })
      .populate('productId');
    
    return NextResponse.json(cartItems);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productId, variantId, quantity } = await request.json();

    await connectDB();
    
    const existingItem = await Cart.findOne({
      userId: session.user.id,
      productId,
      variantId: variantId || null
    });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
      return NextResponse.json(existingItem);
    }

    const cartItem = await Cart.create({
      userId: session.user.id,
      productId,
      variantId,
      quantity
    });

    return NextResponse.json(cartItem);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    );
  }
}