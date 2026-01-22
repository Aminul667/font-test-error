import { Button } from "@/components/ui/button";
import { blogService } from "@/serrvices/blog.service";

export default async function Home() {
  const { data } = await blogService.getBlogPosts(
    {
      isFeatured: false,
    },
    {
      cache: "no-store",
    },
  );

  console.log(data);

  return (
    <div>
      <Button>Click here</Button>
    </div>
  );
}
