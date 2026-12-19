#include "../driver.h"

void	ft_foreach(int *tab, int length, void (*f)(int));

static void	put(int n)
{
	printf("<%d>", n);
}

int	main(int argc, char **argv)
{
	INPUTS("1", "2", "3", "-4");
	int	*t = malloc(sizeof(int) * n_in);

	for (int i = 0; i < n_in; i++)
		t[i] = atoi(in[i]);
	ft_foreach(t, n_in, put);
	printf("\n");
	ft_foreach(t, 0, put);
	printf("(nothing for length 0)\n");
	free(t);
	return (0);
}
