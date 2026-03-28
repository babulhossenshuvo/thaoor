import React from 'react';

const FlagshipStores = () => {
    return (
        <section className="flagship-stores">
            <div className="flagship-banner" style={{
                backgroundImage: 'url(https://via.placeholder.com/1920x800?text=Flagship+Store+Backdrop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '500px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center',
                position: 'relative'
            }}>
                <div className="overlay" style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)'
                }}></div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h2 style={{ fontSize: '4rem', fontWeight: '400', fontFamily: 'var(--font-heading)' }}>Flagship stores</h2>
                    <p style={{ letterSpacing: '3px', textTransform: 'uppercase', marginTop: '1rem' }}>VISIT US TODAY</p>
                </div>
            </div>

            <div className="container" style={{ marginTop: '4rem' }}>
                <h3 style={{ textAlign: 'center', marginBottom: '3rem', letterSpacing: '2px', fontWeight: '400', color: '#666' }}>DISCOVER MORE</h3>
                <div className="grid grid-4">
                    <img src="https://via.placeholder.com/400x500?text=Discover+1" alt="More 1" />
                    <img src="https://via.placeholder.com/400x500?text=Discover+2" alt="More 2" />
                    <img src="https://via.placeholder.com/400x500?text=Discover+3" alt="More 3" />
                    <img src="https://via.placeholder.com/400x500?text=Discover+4" alt="More 4" />
                </div>
            </div>
        </section>
    );
};

export default FlagshipStores;
