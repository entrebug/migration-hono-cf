import { Hono } from "hono";
import { userSchema } from "./db/user.schema";
import { drizzle } from "drizzle-orm/d1";
import { eq } from "drizzle-orm";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.post("/user", async (c) => {
    const body = await c.req.json()

    await drizzle(c.env.DB).insert(userSchema).values(body) 

    return c.json({ msg: 'OK' })
});

app.get("/user", async (c) => {
    const users = await drizzle(c.env.DB).select().from(userSchema);

    return c.json(users)
});

app.patch("/user/:userId", async (c) => {
    const { userId } = c.req.param()
    const body = await c.req.json()

    await drizzle(c.env.DB).update(userSchema).set(body).where(eq(userSchema.userId, Number(userId)))

    return c.json({ msg: 'OK' })
});

app.delete("/user/:userId", async (c) => {
    const { userId } = c.req.param()

    await drizzle(c.env.DB).delete(userSchema).where(eq(userSchema.userId, Number(userId))) 

    return c.json({ msg: 'OK' })
});

export default app;
