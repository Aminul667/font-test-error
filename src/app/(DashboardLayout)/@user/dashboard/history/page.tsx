import HistoryTable from "@/components/Pages/Dashboard/User/History/HistoryTable";
import PaginationControls from "@/components/ui/pagination-controls";
import { blogService } from "@/serrvices/blog.service";

const HistoryPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page: string; limit: string }>;
}) => {
  const { page, limit } = await searchParams;

  const response = await blogService.getBlogPosts({
    page,
    limit,
  });

  console.log(limit);

  const posts = response.data?.data || [];
  const pagination = response.data?.pagination || {
    limit: 2,
    page: 1,
    total: 0,
    totalPages: 1,
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Blog Post History</h1>
      <HistoryTable posts={posts} />

      <PaginationControls meta={pagination} />
    </div>
  );
};

export default HistoryPage;
