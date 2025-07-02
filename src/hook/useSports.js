import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DEFAULT_STALE_TIME } from "../Constants";
import { deleteSport, getSports, getSportType, postSport, getPresignedUrl } from "../api/sportApi";

export const useGetSportType = () => {
    return useQuery({
        queryKey: ['sport_type'],
        queryFn: getSportType,
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const useGetSports = ({page_no = 1, page_size=5}) => {
    return useQuery({
        queryKey: ['sports', page_no, page_size],
        queryFn: () => getSports(page_no, page_size),
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const usePostSport = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: postSport,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sports'] });
        },
    });
};

export const useDeleteSport = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteSport,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sports'] });
            queryClient.invalidateQueries({ queryKey: ['tournaments'] });
        },
    });
};

export const useGetPresignedUrl = () => {
    return useMutation({
        mutationFn: getPresignedUrl,
    });
};