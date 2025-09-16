"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/auth-context";
import type { User } from "@supabase/supabase-js";

export default function UserMenu({ user }: Readonly<{ user: User }>) {
	const { signOut } = useAuth();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="relative h-8 w-8 rounded-full transition-transform duration-200 hover:scale-105"
				>
					<Avatar className="h-8 w-8">
						<AvatarImage
							src={user.user_metadata?.avatar_url || ""}
							alt={user.user_metadata?.name || "User"}
						/>
						<AvatarFallback>
							{user.user_metadata?.name?.[0]?.toUpperCase() || "U"}
						</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-56">
				<div className="flex items-center justify-start gap-2 p-2">
					<div className="flex flex-col space-y-1 leading-none">
						<p className="font-medium">{user.user_metadata?.name || "User"}</p>
						<p className="text-muted-foreground text-sm">{user.email}</p>
					</div>
				</div>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					onClick={async () => {
						signOut().then(() => {
							window.location.reload();
						});
					}}
					className="transition-colors duration-200 hover:bg-muted"
				>
					Log out
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
