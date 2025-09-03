
import axios from "axios";
import Swal from "sweetalert2";

export const handleDelete = async (categoryId: string, fetchCategories: () => void) => {
    const confirm = await Swal.fire({
        title: "Bạn có chắc chắn?",
        text: "Danh mục sẽ bị xóa vĩnh viễn!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy"
    });

    if (!confirm.isConfirmed) return;

    try {
        await axios.delete(`http://localhost:8007/category/${categoryId}`, {
            withCredentials: true
        });

        Swal.fire({
            icon: "success",
            title: "Đã xóa",
            text: "Sản phẩm đã được xóa"
        });

        fetchCategories();
    } catch (err) {
        console.error("Lỗi khi xóa:", err);
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Không thể xóa danh mục"
        });
    }
};
