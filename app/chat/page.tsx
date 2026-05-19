"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingState } from "@/components/shared/loading-state";
import { EmptyState } from "@/components/shared/empty-state";
import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ChatPage() {
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/chat")
      .then((res) => res.json())
      .then(setConversations)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-8"><LoadingState variant="list" /></div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">Messages</h1>

      {conversations.length === 0 ? (
        <EmptyState
          title="No conversations"
          description="Start chatting with farmers or buyers from the marketplace."
          actionLabel="Browse Marketplace"
          actionHref="/marketplace"
        />
      ) : (
        <div className="space-y-3">
          {conversations.map((conv: any) => (
            <Link key={conv._id} href={`/chat/${conv._id}`}>
              <Card className="transition-colors hover:bg-muted/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <Avatar>
                    <AvatarFallback>
                      {conv.participants?.slice(0, 2).join("") || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">
                      Conversation
                    </p>
                    {conv.lastMessage && (
                      <p className="text-sm text-muted-foreground truncate">
                        {conv.lastMessage.content}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {conv.updatedAt ? new Date(conv.updatedAt).toLocaleDateString() : ""}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
