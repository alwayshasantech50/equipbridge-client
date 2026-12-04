"use client";

const GlobalError = ({ retry }) => {
    const handleRetry = () => {
        if (typeof retry === "function") {
            retry();
            return;
        }

        window.location.reload();
    };

    const buttonStyle = {
        display: "inline-block",
        padding: "13px 22px",
        border: "none",
        borderRadius: "12px",
        backgroundColor: "#fbbf24",
        color: "#1c1917",
        fontSize: "14px",
        fontWeight: 700,
        cursor: "pointer",
        textDecoration: "none",
    };

    return (
        <html lang="en">
            <body
                style={{
                    margin: 0,
                    backgroundColor: "#faf8f3",
                    color: "#1c1917",
                    fontFamily: "Arial, sans-serif",
                }}
            >
                <main
                    style={{
                        minHeight: "100vh",
                        display: "grid",
                        placeItems: "center",
                        padding: "24px",
                        boxSizing: "border-box",
                    }}
                >
                    <section
                        style={{
                            width: "100%",
                            maxWidth: "520px",
                            padding: "36px",
                            border: "1px solid #e7e5e4",
                            borderRadius: "24px",
                            backgroundColor: "#ffffff",
                            textAlign: "center",
                            boxSizing: "border-box",
                        }}
                    >
                        <p
                            style={{
                                color: "#b45309",
                                fontWeight: 800,
                                fontSize: "16px",
                            }}
                        >
                            EquipBridge.
                        </p>

                        <h1
                            style={{
                                marginTop: "24px",
                                fontSize: "28px",
                                lineHeight: 1.25,
                            }}
                        >
                            We couldn’t open the website.
                        </h1>

                        <p
                            style={{
                                marginTop: "16px",
                                color: "#57534e",
                                fontSize: "14px",
                                lineHeight: 1.8,
                            }}
                        >
                            Please try again, or return to the
                            homepage to continue.
                        </p>

                        <div
                            style={{
                                marginTop: "24px",
                                display: "flex",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                gap: "12px",
                            }}
                        >
                            <button
                                type="button"
                                onClick={handleRetry}
                                style={buttonStyle}
                            >
                                Try again
                            </button>
                            <button
                                type="button"
                                onClick={() => window.location.assign("/")}
                                style={{
                                    ...buttonStyle,
                                    backgroundColor: "#f5f5f4",
                                }}
                            >
                                Homepage
                            </button>
                        </div>
                    </section>
                </main>
            </body>
        </html>
    );
};

export default GlobalError;