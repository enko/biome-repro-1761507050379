import type { FooBar } from "@shared";

export function foo() {
	const bar: FooBar = {
		foo: "blub",
		bar: 42,
	};

	console.dir(bar);
}
