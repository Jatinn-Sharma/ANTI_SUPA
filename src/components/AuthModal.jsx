import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';

const AuthModal = () => {
  const { isModalOpen, closeModal, authView, setAuthView, signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (authView === 'login') {
        const { error } = await signIn(email, password);
        if (error) throw error;
        toast.success('Welcome back!');
      } else if (authView === 'signup') {
        const { error } = await signUp(email, password);
        if (error) throw error;
        toast.success('Account created! You are logged in.');
      } else if (authView === 'forgot') {
        const { error } = await resetPassword(email);
        if (error) throw error;
        toast.success('Password reset email sent!');
        setAuthView('login');
      }
    } catch (error) {
      toast.error(error.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      const { error } = await signInWithGoogle();
      if (error) throw error;
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
      >
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="glassmorphism-dark rounded-2xl shadow-[0_0_50px_rgba(124,58,237,0.15)] w-full max-w-md overflow-hidden relative border border-white/10"
        >
          <button onClick={closeModal} className="absolute top-4 right-4 text-secondary hover:text-white z-10 transition-colors">
            <HiX className="w-6 h-6" />
          </button>

          <div className="p-8">
            <div className="text-center mb-8 relative">
              <h2 className="text-3xl font-poppins font-bold text-glow">
                {authView === 'login' ? 'Welcome Back' : authView === 'signup' ? 'Create Account' : 'Reset Password'}
              </h2>
              <p className="text-secondary text-sm mt-3">
                {authView === 'login' ? 'Sign in to access premium features' : authView === 'signup' ? 'Join Velora for exclusive access' : 'Enter your email to reset your password'}
              </p>
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-[50px] pointer-events-none"></div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-[50px] pointer-events-none"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <div>
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address" 
                  className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all text-white placeholder-secondary/50"
                />
              </div>
              {authView !== 'forgot' && (
               <div>
                  <input 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password" 
                    className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg outline-none focus:border-blue-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-white placeholder-secondary/50"
                  />
                </div>
              )}
              
              {authView === 'login' && (
                <div className="text-right">
                  <button type="button" onClick={() => setAuthView('forgot')} className="text-sm text-secondary hover:text-purple-400 transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-neon py-3 rounded-lg font-bold tracking-widest uppercase disabled:opacity-70 mt-4 shadow-lg border border-purple-500/50"
              >
                {loading ? 'Processing...' : (authView === 'login' ? 'Sign In' : authView === 'signup' ? 'Sign Up' : 'Send Reset Link')}
              </button>
            </form>

            <div className="my-6 flex items-center relative z-10">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="px-3 text-sm text-secondary/50">or</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>

            <button 
              onClick={handleGoogle}
              className="w-full relative z-10 bg-surface/30 border border-white/10 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-3 hover:bg-white/5 hover:border-white/20 transition-all"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              <span>Continue with Google</span>
            </button>

            <div className="text-center mt-6 text-sm text-secondary relative z-10">
              {authView === 'login' ? (
                <>Don't have an account? <button onClick={() => setAuthView('signup')} className="text-purple-400 font-semibold hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">Sign up</button></>
              ) : authView === 'signup' ? (
                <>Already have an account? <button onClick={() => setAuthView('login')} className="text-purple-400 font-semibold hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">Sign in</button></>
              ) : (
                <button onClick={() => setAuthView('login')} className="text-purple-400 font-semibold hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">Back to Sign In</button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AuthModal;