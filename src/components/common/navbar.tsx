import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import UserMenu from "./user-menu";

export async function Navbar() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	const { signOut } = supabase.auth;

	return (
		<nav className="flex h-14 items-center border-b px-4">
			<div className="mx-auto flex flex-1 items-center justify-between px-24">
				{/* Logo */}
				<Link
					href="/"
					className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105"
				>
					<span className="font-bold text-xl">T3 + Supabase</span>
				</Link>

				<div className="flex items-center space-x-4">
					<ThemeToggle />
					{user && <UserMenu user={user} />}
				</div>
			</div>
		</nav>
	);
}
