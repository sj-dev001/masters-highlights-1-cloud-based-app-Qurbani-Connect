"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ChatConversationPage() {
  const params = useParams();

  return (
    <div className="mx-auto flex h-[calc(100vh-12rem)] max-w-4xl flex-col px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        <p className="text-center text-sm text-muted-foreground">Start a conversation</p>
      </div>
      <div className="flex gap-2 border-t pt-4">
        <Input placeholder="Type your message..." className="flex-1" />
        <Button>Send</Button>
      </div>
    </div>
  );
}
