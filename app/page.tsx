// File: pages/index.tsx
import Link from 'next/link';

export default function HomePage() {
    return (
        <div className="markdown-container">
            <div className="markdown-wrapper">
                <div className="markdown-card">
                    <div className="markdown-header">
                        <h1>Bridgify API Platform</h1>
                    </div>

                    <div className="markdown-content">
                        <p>
                            Power your app with seamless attraction search and booking.
                        </p>

                        <div className="flex gap-4 mb-6">
                            <Link
                                href="/docs"
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                            >
                                Read Docs
                            </Link>
                        </div>
                        <div className="flex gap-4 mb-6">
                            <Link
                                href="/reference"
                                className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
                            >
                                API Reference
                            </Link>
                        </div>



                        <footer className="mt-8 text-slate-600 text-sm">
                            <br/>
                            © Bridgify. All rights reserved.
                        </footer>
                    </div>
                </div>
            </div>
        </div>
    );
}
