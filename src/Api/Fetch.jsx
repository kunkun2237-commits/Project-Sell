import React, { useEffect, useState } from 'react';

const Fetch = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/category/electronics')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => console.error("Error fetching products:", err));
    }, []);

    if (loading) {
        return <h2 style={{ textAlign: 'center', marginTop: '100px' }}>📦 Loading electronic products...</h2>;
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.header}>📱 Electronics</h2>
            {data.map((item) => (
                <div
                    key={item.id}
                    style={styles.card}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                    <img src={item.image} alt={item.title} style={styles.image} />
                    <h3 style={styles.title}>{item.title}</h3>
                    <p style={styles.price}>💰 ${item.price}</p>
                    {/* FakeStore API doesn't have “brand” by default */}
                    <button style={styles.button}>🛒 Add to Cart</button>
                </div>
            ))}
        </div>
    );
};

const styles = {
    container: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px',
        padding: '30px',
        backgroundColor: '#f7f8fa',
    },
    header: {
        gridColumn: '1 / -1',
        textAlign: 'center',
        fontSize: '1.8rem',
        marginBottom: '20px',
        color: '#222',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '14px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        padding: '20px',
        textAlign: 'center',
        transition: 'transform 0.25s ease',
    },
    image: {
        width: '180px',
        height: '160px',
        objectFit: 'contain',
        borderRadius: '10px',
        marginBottom: '15px',
        backgroundColor: '#fff'
    },
    title: {
        fontSize: '16px',
        color: '#333',
        marginBottom: '5px',
    },
    price: {
        color: '#007bff',
        fontWeight: 'bold',
        marginBottom: '10px',
    },
    button: {
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        padding: '10px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
    }
};

export default Fetch;
