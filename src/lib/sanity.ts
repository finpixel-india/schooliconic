// This is a placeholder for Sanity Client configuration
// In the future, you can install @sanity/client and configure it here

/*
import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'your-project-id',
  dataset: 'production',
  useCdn: true, // set to `false` to bypass the edge cache
  apiVersion: '2023-05-03', // use current date (YYYY-MM-DD) to target the latest API version
})

// Example usage:
// export async function getPosts() {
//   const posts = await client.fetch('*[_type == "post"]')
//   return posts
// }
*/

export const sanityConfig = {
  projectId: 'placeholder',
  dataset: 'production',
};
