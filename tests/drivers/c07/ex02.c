#include "../driver.h"

int	ft_ultimate_range(int **range, int min, int max);

/* pairs: min max */
int	main(int argc, char **argv)
{
	INPUTS("0", "5", "-3", "3", "5", "5", "7", "2");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		int	min = atoi(in[i]), max = atoi(in[i + 1]);
		int	*r = (int *)1;
		int	size = ft_ultimate_range(&r, min, max);

		printf("ultimate_range(%d, %d) -> size %d, range ", min, max, size);
		if (!r)
			printf("NULL");
		for (int k = 0; r && k < size; k++)
			printf(k ? ", %d" : "%d", r[k]);
		printf("\n");
		free(r);
	}
	return (0);
}
