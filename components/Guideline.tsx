'use client'

import dynamic from "next/dynamic";
// Load Redoc dynamically (client-side)
const SwaggerUI = dynamic(() => import("swagger-ui-react"), { ssr: false });
import "swagger-ui-react/swagger-ui.css";

const RedocStandalone = dynamic(
    () => import("redoc").then(mod => mod.RedocStandalone),
    {ssr: false}
);

export function Guideline() {
    return (
        <>
            {/* API Reference (OpenAPI) */}
            {/*<main className="flex-1 p-6 overflow-y-auto">*/}
            {/*    <RedocStandalone*/}
            {/*        specUrl="/openapi.yaml"*/}
            {/*        options={{*/}
            {/*            theme: {*/}
            {/*                colors: {primary: {main: "#2563eb"}},*/}
            {/*                typography: {fontSize: "14px", fontFamily: "Inter, sans-serif"},*/}
            {/*            },*/}
            {/*            hideDownloadButton: false,*/}
            {/*            nativeScrollbars: true,*/}
            {/*            scrollYOffset: 60,*/}
            {/*        }}*/}
            {/*    />*/}
            <SwaggerUI
                url="/openapi.yaml" // path to your OpenAPI spec
                docExpansion="none" // collapse endpoints by default
                defaultModelsExpandDepth={-1} // hide schema models initially
                deepLinking={true}
                presets={[]}
                supportedSubmitMethods={["get", "post", "put", "delete", "patch"]}
                // optional customizations
                // you can override theme with CSS if needed
            />
            {/*</main>*/}
        </>
    )
}