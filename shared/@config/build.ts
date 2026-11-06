import { rm } from "node:fs/promises";
import { styleText } from "node:util";

export async function build(){
    const message = styleText("green", "Build completed");
    console.time(message);

    const entrypoints = await Array.fromAsync(
        new Bun.Glob("./src/**/*.ts").scan()
    );

    await rm("./build", { recursive: true })
        .catch(() => null);

    const result = await Bun.build({
        entrypoints,
        root: "./src",
        outdir: "./build",
        target: "node",
        external: ["*"],
        format: "esm",
        splitting: false,
    });

    for(const { path } of result.outputs){
        console.log(styleText("gray",
            path.replace(process.cwd(), "")
        ));
    }
    console.log();
    console.timeEnd(message);
}