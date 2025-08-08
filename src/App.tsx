// src/App.tsx
import { AppSidebar } from "./components/app-sidebar";
import { SidebarProvider } from "./components/ui/sidebar";

function App() {
  return (
    <SidebarProvider>
      <AppSidebar/>
      <p className="text-red-200">hi</p>
    </SidebarProvider>
  );
}

export default App;
