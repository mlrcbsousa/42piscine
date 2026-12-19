#include "../driver.h"

int	*ft_map(int *tab, int length, int (*f)(int));

static int	square(int n)
{
	return (n * n);
}

int	main(int argc, char **argv)
{
	INPUTS("1", "2", "3", "-4");
	int	*t = malloc(sizeof(int) * n_in);
	int	*r;

	for (int i = 0; i < n_in; i++)
		t[i] = atoi(in[i]);
	r = ft_map(t, n_in, square);
	printf("squares:");
	for (int i = 0; i < n_in; i++)
		printf(" %d", r[i]);
	printf("\n");
	free(t);
	free(r);
	return (0);
}
