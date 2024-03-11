import { useRouter } from 'next/router';

export default function PostPage() {
 const router = useRouter();
 const { id } = router.query;

 // Utilisez l'ID pour récupérer et afficher les détails du post
 return <p>Post ID: {id}</p>;
}