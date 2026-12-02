import { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    const inputStyle = (hasError) => ({
        width: "100%",
        padding: "12px 16px",
        background: "#f6faff",
        border: `1px solid ${hasError ? "#ba1a1a" : "#e8bcb6"}`,
        borderRadius: 8,
        fontSize: 16,
        color: "#141d23",
        outline: "none",
        boxSizing: "border-box",
    });

    const inputWithIconStyle = (hasError) => ({
        ...inputStyle(hasError),
        paddingRight: 44,
    });

    return (
        <>
            <Head title="Sign Up" />

            <div className="h-screen w-full overflow-hidden flex antialiased" style={{ fontFamily: "Inter, sans-serif", background: "#f6faff", color: "#141d23" }}>

                {/* Left Side: Features Panel — matches Login's left side style */}
                <section className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden" style={{ background: "#ecf5fe" }}>
                    {/* Dot pattern */}
                    <div
                        className="absolute inset-0"
                        style={{
                            opacity: 0.08,
                            backgroundImage: "radial-gradient(circle at 2px 2px, #a30000 1px, transparent 0)",
                            backgroundSize: "32px 32px",
                        }}
                    />

                    <div className="relative z-10 p-12 max-w-lg">
                        {/* Logo */}
                        <div className="flex items-center gap-3 mb-12">
                            <img
                                src="images/logoA.svg"
                                alt="awfulnotes logo"
                                style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "contain", padding: 4 }}
                            />
                            <div>
                                <h1 style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 24, fontWeight: 600, color: "#a30000", margin: 0 }}>awfulnotes</h1>
                                <p style={{ fontSize: 11, letterSpacing: "0.1em", color: "#5e3f3a", textTransform: "uppercase", margin: 0, fontFamily: "JetBrains Mono, monospace" }}>
                                    Lazy Collegers Society
                                </p>
                            </div>
                        </div>

                        {/* Big headline */}
                        <h2 style={{
                            fontFamily: "Hanken Grotesk, sans-serif",
                            fontSize: 48,
                            lineHeight: "56px",
                            fontWeight: 800,
                            letterSpacing: "-0.02em",
                            color: "#141d23",
                            marginBottom: 40,
                        }}>
                            Master your coursework.
                        </h2>

                        {/* Feature List */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                            {[
                                { icon: "task_alt", title: "Track Assignments", desc: "Keep all your tasks, essays, and reading materials in one centralized, easily accessible hub." },
                                { icon: "event_busy", title: "Never Miss a Deadline", desc: "Clear visual cues and prioritizing ensure you submit everything on time, every time." },
                                { icon: "insights", title: "Monitor Progress", desc: 'Visualize your workload and track your journey from "To Do" to "Done".' },
                            ].map(({ icon, title, desc }) => (
                                <div key={icon} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                                    <div style={{ background: "#d10000", borderRadius: "50%", padding: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                        <span className="material-symbols-outlined" style={{ fontSize: 24, color: "#fff" }}>{icon}</span>
                                    </div>
                                    <div>
                                        <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 600, color: "#141d23", margin: "0 0 4px" }}>{title}</h3>
                                        <p style={{ fontSize: 14, color: "#5e3f3a", margin: 0, lineHeight: "20px" }}>{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Decorative blobs */}
                    <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full" style={{ background: "rgba(163,0,0,0.04)", filter: "blur(60px)" }} />
                    <div className="absolute top-1/4 -right-24 w-64 h-64 rounded-full" style={{ background: "rgba(192,0,0,0.04)", filter: "blur(60px)" }} />
                </section>

                {/* Right Side: Registration Form */}
                <section className="w-full lg:w-1/2 flex p-6 sm:p-12 overflow-y-auto" style={{ background: "#f6faff" }}>
                    <div className="w-full max-w-[440px] mx-auto my-auto">

                        {/* Header */}
                        <div className="mb-8">
                            <h2 style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: 32, fontWeight: 700, color: "#141d23", marginBottom: 8 }}>
                                Create an Account
                            </h2>
                            <p style={{ fontSize: 16, color: "#5e3f3a" }}>
                                Ready to become an Academic Achiever? Sign up below.
                            </p>
                        </div>

                        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                            {/* Full Name */}
                            <div>
                                <label htmlFor="name" style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#141d23", marginBottom: 6 }}>
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    placeholder="Jane Doe"
                                    required
                                    autoComplete="name"
                                    style={inputStyle(errors.name)}
                                    onFocus={e => e.target.style.boxShadow = "0 0 0 2px #a30000"}
                                    onBlur={e => e.target.style.boxShadow = "none"}
                                />
                                {errors.name && <p style={{ marginTop: 4, fontSize: 12, color: "#ba1a1a" }}>{errors.name}</p>}
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#141d23", marginBottom: 6 }}>
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData("email", e.target.value)}
                                    placeholder="jane.doe@university.edu"
                                    required
                                    autoComplete="username"
                                    style={inputStyle(errors.email)}
                                    onFocus={e => e.target.style.boxShadow = "0 0 0 2px #a30000"}
                                    onBlur={e => e.target.style.boxShadow = "none"}
                                />
                                {errors.email && <p style={{ marginTop: 4, fontSize: 12, color: "#ba1a1a" }}>{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#141d23", marginBottom: 6 }}>
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={data.password}
                                        onChange={(e) => setData("password", e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                        style={inputWithIconStyle(errors.password)}
                                        onFocus={e => e.target.style.boxShadow = "0 0 0 2px #a30000"}
                                        onBlur={e => e.target.style.boxShadow = "none"}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        style={{ color: "#5e3f3a", background: "none", border: "none", cursor: "pointer" }}
                                    >
                                        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                                            {showPassword ? "visibility" : "visibility_off"}
                                        </span>
                                    </button>
                                </div>
                                <p style={{ marginTop: 6, fontSize: 12, color: "#5e3f3a", opacity: 0.7 }}>Must be at least 8 characters long.</p>
                                {errors.password && <p style={{ marginTop: 4, fontSize: 12, color: "#ba1a1a" }}>{errors.password}</p>}
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label htmlFor="password_confirmation" style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#141d23", marginBottom: 6 }}>
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password_confirmation"
                                        type={showConfirm ? "text" : "password"}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData("password_confirmation", e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                        style={inputWithIconStyle(errors.password_confirmation)}
                                        onFocus={e => e.target.style.boxShadow = "0 0 0 2px #a30000"}
                                        onBlur={e => e.target.style.boxShadow = "none"}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm(!showConfirm)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        style={{ color: "#5e3f3a", background: "none", border: "none", cursor: "pointer" }}
                                    >
                                        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                                            {showConfirm ? "visibility" : "visibility_off"}
                                        </span>
                                    </button>
                                </div>
                                {errors.password_confirmation && <p style={{ marginTop: 4, fontSize: 12, color: "#ba1a1a" }}>{errors.password_confirmation}</p>}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                style={{
                                    width: "100%",
                                    padding: "12px 16px",
                                    border: "none",
                                    borderRadius: 8,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    color: "#fff",
                                    background: processing ? "#936e69" : "#d10000",
                                    cursor: processing ? "not-allowed" : "pointer",
                                    transition: "background 0.2s",
                                    marginTop: 8,
                                }}
                                onMouseEnter={e => { if (!processing) e.target.style.background = "#a30000"; }}
                                onMouseLeave={e => { if (!processing) e.target.style.background = "#d10000"; }}
                            >
                                {processing ? "Creating account..." : "Create Account"}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="mt-8 relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full" style={{ borderTop: "1px solid #e8bcb6" }} />
                            </div>
                            <div className="relative flex justify-center">
                                <span style={{ paddingLeft: 8, paddingRight: 8, background: "#f6faff", fontSize: 12, fontWeight: 600, color: "#5e3f3a" }}>
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        {/* SSO Buttons */}
                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <a
                                href="/auth/google/redirect"
                                style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "10px 16px", border: "1px solid #e8bcb6", borderRadius: 8, background: "#fff", fontSize: 12, fontWeight: 600, color: "#141d23", cursor: "pointer", textDecoration: "none" }}
                            >
                                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                                Google
                            </a>

                            <button type="button" style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "10px 16px", border: "1px solid #e8bcb6", borderRadius: 8, background: "#fff", fontSize: 12, fontWeight: 600, color: "#141d23", cursor: "pointer" }}>
                                <span className="material-symbols-outlined mr-2" style={{ fontSize: 20 }}>school</span>
                                Institution
                            </button>
                        </div>

                        <p className="mt-8 text-center" style={{ fontSize: 14, color: "#5e3f3a" }}>
                            Already have an account?{" "}
                            <Link href={route("login")} style={{ color: "#a30000", fontWeight: 600, textDecoration: "none" }}>
                                Log in here
                            </Link>
                        </p>
                    </div>
                </section>
            </div>
        </>
    );
}