export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        Welcome to Stunning Octo Happiness
      </h1>
      <p style={{ fontSize: '1.25rem', color: '#666' }}>
        A Next.js application with Vercel Web Analytics enabled
      </p>
    </main>
  )
}
