import React from "react";

function Buble() {
    const handleParentclick = (event) => {
        alert('Parent clicked');
    };
    const handlechildclick = (event) => {
        alert('Child clicked');
        event.stopPropagation();
        // Stop the event from building
    };
    return(
        <div onclick={handleParentclick}>
            <div onclick={handlechildclick}>
                
            </div>
        </div>
    )

}