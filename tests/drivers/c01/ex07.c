#include "../driver.h"

static void	print_tab(int *t, int n)
{
	printf("[");
	for (int i = 0; i < n; i++)
		printf(i ? ", %d" : "%d", t[i]);
	printf("]");
}

void	ft_rev_int_tab(int *tab, int size);

int	main(int argc, char **argv)
{
	INPUTS("1", "2", "3", "4", "5");
	int	*t = malloc(sizeof(int) * (n_in + 1));

	for (int size = 0; size <= n_in; size++)
	{
		for (int i = 0; i < n_in; i++)
			t[i] = atoi(in[i]);
		ft_rev_int_tab(t, size);
		printf("size %d: ", size);
		print_tab(t, n_in);
		printf("\n");
	}
	free(t);
	return (0);
}
