import React from 'react'
import PropTypes from 'prop-types'

const BlurBlob = ({ position, size }) => {
    //DESTRUCTURE POSITION AND SIZE
    const { top, left } = position;
    const { width, height } = size;
    return (
        <div className="absolute pointer-events-none"

            style={{
                top: top,
                left: left,
                width: width,
                height: height,
                transform: 'translate(-50%, -50%)'
            }}
        >

             <div className="w-full h-full rounded-full bg-purple-500 opacity-20 blur-3xl animate-blob" />

             

        </div >
    )

}

//Define PropTypes for BlurBlob component
BlurBlob.propTypes = {
    position: PropTypes.shape({
        top: PropTypes.string,
        left: PropTypes.string,
    }),
    size: PropTypes.shape({
        width: PropTypes.string,
        height: PropTypes.string,
    }),
};

export default BlurBlob;