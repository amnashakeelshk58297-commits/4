import Image from "next/image";

export default function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "80px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "blue" }}>Welcome</h1>
      <p>Simple Next.js Home Page with Image</p>

      {/* Image */}
      <Image
        src="/pic.jpg"
        alt="My Image"
        width={300}
        height={200}
      />

      <br /><br />

      <button
        style={{
          padding: "10px 20px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>
    </div>
  );
}