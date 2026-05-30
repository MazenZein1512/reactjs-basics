import React from "react";
import { createRoot } from "react-dom/client";

import { Header } from "./components/Header";
import { Home } from "./components/Home";

class App extends React.Component {
    render() {
        return (
            <div className="container">
                <div className="row">
                    <div className="col-xs-10 col-xs-offset-1">
                        <Header/>
                    </div>
                </div>
            <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12">
                        <Home/>
                    </div>
                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById("app"));
root.render(<App />);