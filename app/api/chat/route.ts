import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    const response = {
      role: 'assistant',
      content: `You asked: "${message}". This is a placeholder response. To enable real AI responses, please integrate with an AI API like OpenAI.`,
    };

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
