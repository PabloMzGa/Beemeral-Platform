export default function LogoCarousel() {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center",   paddingTop: "50px",
      marginBottom: "50px", }}
    >
      <h2
        style={{
          paddingTop: "25px",
          paddingBottom: "0px",
          marginBottom: "0px",
        }}
      >
        Trusted by
      </h2>

      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "center",
          paddingTop: "40px",
          gap: "15px",
        }}
      >
        <div className="slide">
          <img src="/_IMG/Clients/C1.webp" alt="" style={{ width: "200px" }} />
        </div>
        <div className="slide">
          <img src="/_IMG/Clients/C2.webp" alt="" style={{ width: "200px" }} />
        </div>
        <div className="slide">
          <img src="/_IMG/Clients/C3.png" alt="" style={{ width: "200px" }} />
        </div>
        <div className="slide">
          <img src="/_IMG/Clients/C4.png" alt="" style={{ width: "200px" }} />
        </div>
        <div className="slide">
          <img src="/_IMG/Clients/C5.webp" alt="" style={{ width: "200px" }} />
        </div>
      </div>
    </div>
  );
}
