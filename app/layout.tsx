import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
title: "Topic2PhD",
description: "Autonomous research intelligence platform",
};

export default function RootLayout({children}:{children:ReactNode}) {
return (
<html lang="en">
<body>
{children}
</body>
</html>);
}
