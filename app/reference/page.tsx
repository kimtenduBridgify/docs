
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


export default function Page() {
    const filePath = path.join(process.cwd(), "docs", "guidelines.md");
    const content = fs.readFileSync(filePath, "utf-8");

    return (
        <div className="markdown-container">
            <div className="markdown-wrapper">
                <div className="markdown-card">
                    <div className="markdown-header">
                        <h1>Bridgify Merchant API – reference</h1>
                    </div>
                    <div className="markdown-content">
                            <ReactMarkdown
                                components={{
                                    h1: ({children}) => (
                                        <h1 className="text-3xl font-bold text-slate-800 mb-6 pb-3 border-b-2 border-blue-200">
                                            {children}
                                        </h1>
                                    ),
                                    h2: ({children}) => (
                                        <h2 className="text-2xl font-semibold text-slate-700 mb-4 mt-8">
                                            {children}
                                        </h2>
                                    ),
                                    h3: ({children}) => (
                                        <h3 className="text-xl font-medium text-slate-700 mb-3 mt-6">
                                            {children}
                                        </h3>
                                    ),
                                    p: ({children}) => (
                                        <p className="text-slate-600 mb-4 leading-relaxed">
                                            {children}
                                        </p>
                                    ),
                                    ul: ({children}) => (
                                        <ul className="list-none space-y-2 mb-4">
                                            {children}
                                        </ul>
                                    ),
                                    ol: ({children}) => (
                                        <ol className="list-decimal list-inside space-y-2 mb-4 text-slate-600">
                                            {children}
                                        </ol>
                                    ),
                                    li: ({children}) => (
                                        <li className="flex items-start">
                                            <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                            <span className="text-slate-600">{children}</span>
                                        </li>
                                    ),
                                    strong: ({children}) => (
                                        <strong className="font-semibold text-slate-800">
                                            {children}
                                        </strong>
                                    ),
                                    code: ({children}) => (
                                        <code className="bg-slate-100 text-blue-700 px-2 py-1 rounded-md text-sm font-mono">
                                            {children}
                                        </code>
                                    ),
                                    pre: ({children}) => (
                                        <div className="bg-slate-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto">
                                            <pre className="font-mono text-sm">{children}</pre>
                                        </div>
                                    ),
                                    blockquote: ({children}) => (
                                        <blockquote className="border-l-4 border-blue-500 bg-blue-50 p-4 mb-4 rounded-r-lg">
                                            <div className="text-slate-700 italic">{children}</div>
                                        </blockquote>
                                    ),
                                    hr: () => (
                                        <hr className="my-8 border-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
                                    ),
                                    em: ({children}) => (
                                        <em className="text-slate-500 italic">{children}</em>
                                    ),
                                    a: ({href, children}) => (
                                        <a
                                            href={href}
                                            className="text-blue-600 hover:text-blue-800 underline decoration-blue-300 hover:decoration-blue-500 transition-colors"
                                        >
                                            {children}
                                        </a>
                                    )
                                }}
                            >
                                {content}
                            </ReactMarkdown>
                        </div>
                </div>
            </div>
        </div>
    );

}