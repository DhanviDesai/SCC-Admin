import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { deleteTournament, getCities, getSeasons, getTournaments, getTournamentType, postTournament, putTournament } from "../api/tournamentApi"
import { DEFAULT_STALE_TIME } from "../Constants"

export const useGetCities = () => {
    return useQuery({
        queryFn: getCities,
        queryKey: ['cities'],
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const useGetTournamentTypes = () => {
    return useQuery({
        queryFn: getTournamentType,
        queryKey: ['tournament_type'],
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const useGetSeasons = (successCallback) => {
    return useQuery({
        queryFn: getSeasons,
        queryKey: ['seasons'],
        staleTime: DEFAULT_STALE_TIME,
        onSuccess: (data) => {
            console.log("onSuccess in useQuery");
            successCallback(data);
        },
    });
};

export const useGetTournaments = (page_no, season_id) => {
    return useQuery({
        queryFn: () => getTournaments(page_no, season_id),
        queryKey: ['tournaments', page_no],
        staleTime: DEFAULT_STALE_TIME,
    });
};

export const usePostTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: postTournament,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['tournaments']});
        },
    });
};

export const useDeleteTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteTournament,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['tournaments']});
        },
    });
};

export const usePutTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: putTournament,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['tournaments']});
        }
    })
}