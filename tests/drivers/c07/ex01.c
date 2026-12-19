#include "../driver.h"

int	*ft_range(int min, int max);

/* pairs: min max */
int	main(int argc, char **argv)
{
	INPUTS("0", "5", "-3", "3", "5", "5", "7", "2");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		int	min = atoi(in[i]), max = atoi(in[i + 1]);
		int	*r = ft_range(min, max);

		printf("range(%d, %d) -> ", min, max);
		if (!r)
			printf("NULL");
		for (int k = 0; r && k < max - min; k++)
			printf(k ? ", %d" : "%d", r[k]);
		printf("\n");
		free(r);
	}
	return (0);
}
