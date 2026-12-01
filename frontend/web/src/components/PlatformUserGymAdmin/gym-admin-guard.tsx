"use client";
import type { PlatformUserSession } from "./types";

interface Props { user: PlatformUserSession | null; signInHref: string; switchHref: string; logout: () => void }

export function GymAdminNotice({ user, signInHref, switchHref, logout }: Props) {
    const signedOut = !user;
    return (
        <div role="alert" className="mx-auto max-w-md rounded-xl border border-white/10 bg-neutral-900 p-6 text-center">
            <h2 className="text-lg font-semibold text-neutral-100">{signedOut ? "Sign in to manage your gym" : "This workspace is for gyms"}</h2>
            <p className="mt-2 text-sm text-neutral-400">
                {signedOut ? "You need a gym owner account to open the Gym Admin." : `You are signed in as a ${user.vertical.toLowerCase()} account. Switch to a gym account to continue.`}
            </p>
            <div className="mt-5 flex justify-center gap-2">
                {signedOut ? (
                    <a href={signInHref} className="rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-white">Sign in</a>
                ) : (
                    <>
                        <a href={switchHref} className="rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-white">Switch vertical</a>
                        <button onClick={logout} className="rounded-lg border border-white/10 px-4 py-2 text-sm text-neutral-200 hover:bg-white/5">Sign out</button>
                    </>
                )}
            </div>
        </div>
    );
}