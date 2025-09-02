import Button from "@/components/button";
import SpanLoading from "@/components/loading/spanLoading";

function CompView() {
    return (
        //
        <div className="grid grid-cols-2 gap-3 p-4">
            <Button>Save</Button>
            <Button
                as="a"
                href="/docs"
                variant="outline"
                color="neutral"
                rounded="full">
                Xem tài liệu
            </Button>

            <Button
                as="span"
                variant="ghost"
                color="success"
                rounded="full"
                size="sm">
                Online
            </Button>

            <Button loading>Đang xử lý...</Button>

            <Button
                leftIcon={
                    <svg
                        className="h-4 w-4"
                        viewBox="0 0 20 20">
                        <path
                            d="M5 10h10"
                            stroke="currentColor"
                            strokeWidth="2"
                        />
                    </svg>
                }
                rightIcon={<span>→</span>}
                color="danger"
                variant="outline">
                Xoá
            </Button>

            <form>
                {/* ...inputs */}
                <Button
                    type="submit"
                    color="success">
                    Gửi
                </Button>
            </form>

            <div className="flex items-center">
                <SpanLoading /> <p>Đang tải dữ liệu...</p>
            </div>
        </div>
    );
}

export default CompView;
