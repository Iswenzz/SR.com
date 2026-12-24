import "server-only";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";

import { PrismaClient } from "@/generated/prisma/client";

declare global {
	var prisma: PrismaClient;
	var prismaAdapter: PrismaMariaDb;
}

const connectPrisma = async () => {
	if (!process.env.DATABASE_URL) {
		throw new Error("⚠️ DATABASE_URL missing from .env");
	}
	if (global.prisma) {
		return global.prisma;
	}
	try {
		console.log("✅ Initializing Prisma");
		const url = new URL(process.env.DATABASE_URL);
		global.prismaAdapter = new PrismaMariaDb({
			host: url.hostname,
			port: Number(url.port),
			user: decodeURIComponent(url.username),
			password: decodeURIComponent(url.password),
			database: url.pathname.slice(1),
			connectionLimit: 20
		});
		// Pages and API routes each load this module, and share one pool only through the global object.
		global.prisma = new PrismaClient({ adapter: global.prismaAdapter });
	} catch (e) {
		console.error(e);
		throw e;
	}
	return global.prisma;
};

export default connectPrisma;
