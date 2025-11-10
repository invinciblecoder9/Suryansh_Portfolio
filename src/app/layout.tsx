import type { Metadata } from 'next'
import './globals.css'


export const metadata: Metadata = {
title: 'Suryansh Ayush – Portfolio',
description: 'Portfolio of Suryansh Ayush: DS&AI @ IIIT Dharwad – Projects, Skills, Achievements',
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body>{children}</body>
</html>
)
}