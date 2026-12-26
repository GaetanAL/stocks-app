'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
}  from "@/components/ui/dropdown-menu";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { LogOut } from "lucide-react";
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import NavItems from "@/components/NavItems";

const UserDropdown = () => {
    const router = useRouter();

    const handleSignOut  = async () => {
        router.push("/sign-in");
    }

    const user = { name: 'John', email: 'johndoe@gmail.com' }

    return (
        <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button variant="ghost" className="flex items-center gap-3 text-gray-400 hover:text-green-500">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback className="bg-green-500 text-green-900 text-sm font-bold">
                                    {user.name[0]}
                                </AvatarFallback>
                            </Avatar>
                            <div className="hidden md:flex flex-col items-start">
                                <span className="text-base font-medium text-gray-400">
                                    {user.name}
                                </span>
                            </div>
                        </Button>
                    }
                />
                <DropdownMenuContent align="center" className="w-max p-1.5 text-gray-400">
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>
                            <div className="flex relative items-center gap-3 py-2">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src="https://github.com/shadcn.png" />
                                    <AvatarFallback className="bg-green-500 text-green-900 text-sm font-bold">
                                        {user.name[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col whitespace-nowrap">
                                    <span className="text-base font-medium text-gray-400">
                                        {user.name}
                                    </span>
                                    <span className="text-sm text-gray-500"> {user.email} </span>
                                </div>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-gray-600"/>
                        <DropdownMenuItem onClick={handleSignOut} className="font-mono text-base text-gray-100 font-medium focus:bg-transparent focus:text-red-500 transition-colors cursor-pointer">
                            <LogOut className="h-4 w-4 mr-2 hidden sm:block " />
                            Logout
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="hidden sm:block bg-gray-600"/>
                        <nav className="sm:hidden">
                            <NavItems />
                        </nav>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
        </DropdownMenu>
    )
}
export default UserDropdown
