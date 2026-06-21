
import Content1 from "./content";
import Footer1 from "./footer";
import Header1 from "./header";
import Nav1 from "./nav";



function Example_1 () {
    return (
        <div>
            <Header1 />
            <Footer1 />
            <div style={{display: "flex"}}>
            <Content1 />
            <Nav1 />
            </div>
        </div>
    )
}

export default Example_1;
