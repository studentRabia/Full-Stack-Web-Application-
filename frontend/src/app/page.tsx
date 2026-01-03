'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';

export default function Home() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Redirect to dashboard if already authenticated
    if (isAuthenticated()) {
      router.push('/dashboard');
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <main style={styles.main}>
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>Todo App</h1>
        <p style={styles.description}>
          A simple, secure task management application.
          Create an account to start organizing your tasks today.
        </p>

        <div style={styles.actions}>
          <Link href="/login" style={styles.primaryButton}>
            Log In
          </Link>
          <Link href="/signup" style={styles.secondaryButton}>
            Sign Up
          </Link>
        </div>

        <div style={styles.features}>
          <div style={styles.feature}>
            <h3>Create Tasks</h3>
            <p>Quickly add new tasks with titles and descriptions.</p>
          </div>
          <div style={styles.feature}>
            <h3>Track Progress</h3>
            <p>Mark tasks as complete and monitor your productivity.</p>
          </div>
          <div style={styles.feature}>
            <h3>Stay Organized</h3>
            <p>Sort, search, and filter your tasks with ease.</p>
          </div>
        </div>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  container: {
    maxWidth: '800px',
    textAlign: 'center',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  description: {
    fontSize: '1.25rem',
    color: 'var(--secondary)',
    marginBottom: '2rem',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginBottom: '3rem',
  },
  primaryButton: {
    padding: '0.75rem 2rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    fontWeight: '500',
  },
  secondaryButton: {
    padding: '0.75rem 2rem',
    backgroundColor: 'transparent',
    color: 'var(--primary)',
    border: '2px solid var(--primary)',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    fontWeight: '500',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  feature: {
    padding: '1.5rem',
    border: '1px solid var(--border)',
    borderRadius: '0.5rem',
  },
};
