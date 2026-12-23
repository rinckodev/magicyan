import { rm } from "node:fs/promises";
import { styleText } from "node:util";
import { Glob, build as bunBuild } from "bun";

export async function build(){
    const message = styleText("green", "Build completed");
    console.time(message);

    const entrypoints = await Array.fromAsync(
        new Glob("./src/**/*.ts").scan()
    );

    await rm("./build", { recursive: true })
        .catch(() => null);

    const result = await bunBuild({
        entrypoints,
        root: "./src",
        outdir: "./build",
        target: "node",
        external: ["*"],
        format: "esm",
        splitting: false,
        check: true,
        dts: true
    });

    for(const { path } of result.outputs){
        console.log(styleText("gray",
            path.replace(process.cwd(), "")
        ));
    }
    console.log();
    console.timeEnd(message);
}