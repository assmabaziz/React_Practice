

function CmptTest() {
    
    const rien = {
        title: "rien",
        val: 50,
        ref: 3500
    }
    
    
    return (
        <>
        <h3>Title: {rien.title.toUpperCase()}</h3>
        <h4>Value: {rien.val}</h4>
        <h4>Reference: {rien.ref}</h4>
        <h5>{rien.val * rien.ref}</h5>
        
        
        </>
    );
}

export default CmptTest;