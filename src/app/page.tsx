import ChatInterface from "@/components/chat-interface";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 font-body text-foreground">
      <main className="flex w-full flex-grow items-center justify-center">
        <ChatInterface />
      </main>
      <footer className="w-full p-4 text-center text-sm text-muted-foreground">
        This is a demo event assistant chatbot created by Francisco Manneh.
      </footer>
    </div>
  );
}
