import LogoCarousel from "./LogoCarousel";

export default function Hero() {
  /* Lógicas */
  return (
    // Aquímel HTML
    <div
      id="Featured"
      style={{
        width: "100%",
        borderRadius: "0px",
        marginBottom: "0px",
      }}
    >
      <div
        id="Featured1"
        className="feat1"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "45px",

              paddingBottom: "0px",
              color: "#212322",
            }}
          >
            BOOST YOUR{" "}
            <div
              style={
                {
                  /*backgroundColor: "#00B282",
                padding: "10px",
                borderRadius: "50px",
                border: "5px solid #212322",
                marginLeft: "15px",
                marginTop: "-15px",
                color: "#fff",
                boxShadow: "5px 5px #212322",
                paddingLeft: "15px",
                paddingRight: "15px",*/
                }
              }
              className="rainbow"
            >
              CREATIVITY
            </div>
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ paddingTop: "0px" }}>
            Upload your 3d files and images and analyze them for errors in a
            matter of seconds
          </p>

          <div
            style={{
              marginBottom: "-3px",
              borderBottom: "0px",
              paddingTop: "50px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src="demo.png"
              style={{
                width: "75%",
                borderRadius: "15px 15px 0px 0px",
                marginBottom: "0px",
              }}
            ></img>
          </div>
        </div>
      </div>
      <LogoCarousel />
    </div>
  );
}
