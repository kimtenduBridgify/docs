
import dynamic from "next/dynamic";
import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import { Guideline } from "@/components/Guideline";
// // Load Redoc dynamically (client-side)
// const RedocStandalone = dynamic(
//     () => import("redoc").then(mod => mod.RedocStandalone),
//     { ssr: false }
// );


export default function DocsPage() {

    return (
        <>
            <Guideline />
        </>
    );
}