import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteComapny, getCompanies, getCompanyPage, getPresignedUrl, postComapny } from "../api/companyApi";
import { DEFAULT_STALE_TIME } from "../Constants";

export const useGetCompanies = (page_no) => {
    return useQuery({
        queryKey: ['companies', page_no],
        queryFn: () => getCompanies(page_no),
        keepPreviousData: true,
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const usePostComapny = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: postComapny,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['companies']});
        },
    });
};

export const useDeleteComapny = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteComapny,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['companies']});
        },
    });
};

export const useGetPresignedUrl = () => {
    return useMutation({
        mutationFn: getPresignedUrl,
    });
};

export const useGetCompanyPage = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: getCompanyPage,
    });
};
