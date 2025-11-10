'use client'

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ModeToggle(){
    const { setTheme } = useTheme();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 px-0 ml-2">
                    <Sun className="rotate-0 scale-100 transiction-all dark:route-0 drak:scale-100"/>
                    <Moon className="absolute rotate-90 scale-0 transiction-all dark:rotate-0 dark:scale-100"/>
                </Button>
            </DropdownMenuTrigger>
            
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme('light')}>Light</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>Dark</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('system')}>System</DropdownMenuItem>
            </DropdownMenuContent>
        
        </DropdownMenu>
    )
            
}
