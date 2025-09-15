import Link from "next/link";

import { Navbar } from "@/components/common/navbar";
import { LatestPost } from "@/components/post/post";
import { HydrateClient, api } from "@/trpc/server";

export default async function Home() {
	const hello = await api.post.hello({ text: "from tRPC" });

	void api.post.getLatest.prefetch();

	return (
		<HydrateClient>
			<main className="min-h-screen">
				<Navbar />
				<div className="flex w-full flex-col items-center justify-center gap-12 px-4 py-16">
					<div className="flex flex-col items-center gap-2">
						<p className="text-2xl text-white">
							{hello ? hello.greeting : "Loading tRPC query..."}
						</p>
					</div>
					<LatestPost />
				</div>
			</main>
		</HydrateClient>
	);
}
