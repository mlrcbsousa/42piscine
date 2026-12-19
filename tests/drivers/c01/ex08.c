#include "../driver.h"

static void	print_tab(int *t, int n)
{
	printf("[");
	for (int i = 0; i < n; i++)
		printf(i ? ", %d" : "%d", t[i]);
	printf("]");
}

void	ft_sort_int_tab(int *tab, int size);

static int	cmp(const void *a, const void *b)
{
	return ((*(int *)a > *(int *)b) - (*(int *)a < *(int *)b));
}

int	main(int argc, char **argv)
{
	INPUTS("5", "-3", "9", "0", "9", "-2147483648", "2147483647", "1");
	int	*t = malloc(sizeof(int) * n_in);
	int	*want = malloc(sizeof(int) * n_in);

	for (int i = 0; i < n_in; i++)
		t[i] = want[i] = atoi(in[i]);
	qsort(want, n_in, sizeof(int), cmp);
	ft_sort_int_tab(t, n_in);
	print_tab(t, n_in);
	printf(" (%s)\n", verdict(!memcmp(t, want, sizeof(int) * n_in)));
	free(t);
	free(want);
	return (0);
}
