import { hash, compare } from "bcryptjs";

/**
 * Hashes a plain text password using bcrypt
 * @param {string} password - The plain text password to hash
 * @returns {Promise<string>} The hashed password
 */
export async function hashPassword(password) {
  const hashedPassword = await hash(password, 12);
  return hashedPassword;
}

/**
 * Verifies a plain text password against a hashed password
 * @param {string} password - The plain text password to verify
 * @param {string} hashedPassword - The hashed password to compare against
 * @returns {Promise<boolean>} True if passwords match, false otherwise
 */
export async function verifyPassword(password, hashedPassword) {
  const isValid = await compare(password, hashedPassword);
  return isValid;
}

/**
 * Server-side helper to redirect unauthenticated users to login page
 * Use in getServerSideProps to protect pages
 * @param {Function} getSession - NextAuth getSession function
 * @param {Object} context - Next.js page context
 * @returns {Promise<Object>} Either a redirect object or props with session
 */
export async function redirectUnauthenticated(getSession, context) {
  const session = await getSession({ req: context.req });

  if (!session) {
    return {
      redirect: {
        destination: "/auth",
        permanent: false
      }
    };
  }

  return {
    props: { session }
  };
}