import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Send } from 'lucide-react';
import { users } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

export default function ChatPage({ params }: { params: { id: string } }) {
  const otherUser = users.find((u) => u.id === params.id);
  if (!otherUser) {
    notFound();
  }
  
  const currentUser = users.find(u => u.id === 'user1'); // Mock current user
  const otherUserAvatar = PlaceHolderImages.find((img) => img.id === otherUser.avatarImageId);
  const currentUserAvatar = currentUser ? PlaceHolderImages.find((img) => img.id === currentUser.avatarImageId) : null;

  const messages = [
    { senderId: otherUser.id, text: "Hi! I saw your vintage camera listing. I'm interested in a trade." },
    { senderId: 'user1', text: "Hey! Glad you like it. What do you have to offer?" },
    { senderId: otherUser.id, text: "I have an acoustic guitar. It's in great condition. Are you interested?" }
  ];

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="h-[75vh] flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <div className="flex items-center space-x-4">
               <Button variant="ghost" size="icon" className="md:hidden" asChild>
                  <Link href="/"><ArrowLeft/></Link>
               </Button>
              <Avatar>
                {otherUserAvatar && <AvatarImage src={otherUserAvatar.imageUrl} alt={otherUser.name} />}
                <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-semibold">{otherUser.name}</span>
                <span className="text-xs text-muted-foreground">Active now</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.map((msg, index) => {
              const isCurrentUser = msg.senderId === 'user1';
              const sender = isCurrentUser ? currentUser : otherUser;
              const senderAvatar = isCurrentUser ? currentUserAvatar : otherUserAvatar;
              return (
                 <div key={index} className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : ''}`}>
                   {!isCurrentUser && (
                      <Avatar className="h-8 w-8">
                        {senderAvatar && <AvatarImage src={senderAvatar.imageUrl} alt={sender?.name} />}
                        <AvatarFallback>{sender?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                   )}
                  <div className={`rounded-lg px-4 py-2 max-w-xs lg:max-w-md ${isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p>{msg.text}</p>
                  </div>
                   {isCurrentUser && (
                      <Avatar className="h-8 w-8">
                        {senderAvatar && <AvatarImage src={senderAvatar.imageUrl} alt={sender?.name} />}
                        <AvatarFallback>{sender?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                   )}
                 </div>
              );
            })}
          </CardContent>
          <CardFooter className="p-4 border-t">
            <div className="relative w-full">
              <Input placeholder="Type a message..." className="pr-12 h-10" />
              <Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
