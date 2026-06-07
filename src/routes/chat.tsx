import { createFileRoute } from '@tanstack/react-router'
import Chatbot from '../components/Chatbot'

export const Route = createFileRoute('/chat')({
  component: ChatPage,
})

function ChatPage() {
  return <Chatbot />
}
