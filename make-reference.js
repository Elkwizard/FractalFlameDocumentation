import fs from "node:fs";
import path from "node:path";

const split = lines => {
	const result = [[]];
	for (const line of lines) {
		if (!line.trim()) {
			result.push([]);
		} else {
			result.at(-1).push(line);
		}
	}
	return result;
};

const parseProperty = (ctx, prop) => {
	prop = prop.trim();

	if (prop.startsWith("@"))
		return ctx[prop.slice(1).trim()];

	const attrs = new Set();
	while (true) {
		const match = prop.match(/^'(\w+)\s+/);
		if (!match) break;
		attrs.add(match[1]);
		prop = prop.slice(match[0].length);
	}

	const [id, desc] = prop
		.split("::")
		.map(side => side.trim());

	const [, type, name] = id.match(/^(.*) (\S*)$/);

	return {
		attrs, type, name,
		desc: desc[0].toUpperCase() + desc.slice(1)
	};
};

const smaller = (text, levels = 1) => {
	if (!levels) return text;
	return `<small>${smaller(text, levels - 1)}</small>`;
};

const newline = `<br>\n`;

const SECTIONS = {
	title(title, ...description) {
		if (title.startsWith("class ")) {
			this.title = title.replace("class ", "");
			this.isClass = true;
		} else {
			this.title = title;
			this.isClass = false;
		}
		return `# ${title}\n${description.join("\n")}`;
	},
	source(source) {
		const link = `https://github.com/XenTempest/FractalFlame/blob/master/${source}.ts`;
		return `> [!NOTE]\nThe associated source code can be found in [${source}.ts](${link}).`;
	},
	properties(...lines) {
		const properties = lines
			.map(line => {
				const prop = parseProperty(this.props, line);
				this.props[prop.name] = prop;
				const propPath = this.isClass ? `${this.title}.` : "";
				return `### ${propPath}${prop.name}\nType: \`${prop.type}\`${newline}${prop.desc}`;
			})
			.join("\n\n");
		
		return `## Properties\n${properties}`;
	},
	functions(...lines) {
		const functions = split(lines)
			.map((methodLines, methodIndex, { length: totalMethods }) => {
				const header = methodLines.shift();
				const parameters = [];
				if (header.endsWith("(")) {
					while (!methodLines[0].startsWith(")"))
						parameters.push(parseProperty(
							this.props, methodLines.shift()
						));
				}
				const desc = methodLines.join("\n");

				const signature = parseProperty(
					this.props, (header + desc).replace(/\(\)\s*(?=\s*::)/, " ")
				);
				
				const detailedParams = parameters.length
					? `#### Parameters\n${
						parameters
							.map(param => `* **${
								param.name
							}**${newline}\tType: \`${
								param.type
							}\`${newline}\t${
								param.desc
							}`)
							.join("\n")
					}`
					: "";

				const detailedReturn = signature.type !== "void"
					? `#### Return Type\n\`${signature.type}\``
					: "";

				const propPath = this.isClass ? `${this.title}${
					signature.attrs.has("static") ? "" : ".prototype"
				}.` : "";

				const bar = methodIndex === totalMethods - 1 ? "" : "---";

				return `### ${smaller(propPath, 3)}<br>${signature.name}(${
					parameters
						.map(param => param.name)
						.join(", ")
				})\n${signature.desc}\n${detailedReturn}\n${detailedParams}\n\n${bar}`;
			})
			.join("\n\n");

		const title = this.isClass ? "Methods" : "Functions";
		return `## ${title}\n${functions}`;
	}
};

const compile = content => {
	content = content.replace(/\r\n/g, "\n");
	content = content.replace(/^# /, "## Title\n");
	const context = {
		title: "",
		isClass: false,
		props: { __proto__: null }
	};
	const sections = content
		.split("##")
		.slice(1)
		.map(section => {
			const [type, ...lines] = section
				.trim()
				.split("\n");
			const sectionName = type.toLowerCase();
			return SECTIONS[sectionName].apply(context, lines);
		})
		.join("\n\n");
	return sections.replaceAll("\n", "\r\n");
};

const [,, src, dst] = process.argv;

const getFiles = root => {
	if (fs.statSync(root).isDirectory())
		return fs.readdirSync(root)
			.map(sub => path.join(root, sub))
			.flatMap(getFiles);

	return [root];
};

for (const file of getFiles(src)) {
	const content = fs.readFileSync(file, "utf-8");
	const compiled = compile(content);
	const dstPath = path.join(
		dst, path.relative(src, file)
	).replace(/\.src\.md$/, ".md");
	fs.writeFileSync(dstPath, compiled, "utf-8");
}