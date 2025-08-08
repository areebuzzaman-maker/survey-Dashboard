
import { SidebarProvider } from "../sidebar"
import { AppSidebar } from "../../app-sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        {/* <SidebarTrigger /> */}
      
      </main>
    </SidebarProvider>
  )
}

