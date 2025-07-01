import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DEFAULT_STALE_TIME } from "../Constants";
import { deleteSport, getSports, getSportType, postSport } from "../api/sportApi";

export const useGetSportType = () => {
    return useQuery({
        queryKey: ['sport_type'],
        queryFn: getSportType,
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const useGetSports = () => {
    return useQuery({
        queryKey: ['sports'],
        queryFn: getSports,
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
        },
    });
};