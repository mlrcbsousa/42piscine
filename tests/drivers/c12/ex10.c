#include "../driver.h"

#include "ft_list.h"

/* Given with the exercises after the first. */
__attribute__((weak)) t_list	*ft_create_elem(void *data)
{
	t_list	*e = malloc(sizeof(t_list));

	e->data = data;
	e->next = NULL;
	return (e);
}

__attribute__((unused)) static t_list	*from(int n, char **s)
{
	t_list	*head = NULL, **tail = &head;

	for (int i = 0; i < n; i++)
	{
		*tail = ft_create_elem(s[i]);
		tail = &(*tail)->next;
	}
	return (head);
}

__attribute__((unused)) static void	print(const char *label, t_list *l)
{
	printf("%s[", label);
	for (t_list *e = l; e; e = e->next)
		printf(e == l ? "%s" : ", %s", (char *)e->data);
	printf("]\n");
}

__attribute__((unused)) static void	release(t_list *l)
{
	while (l)
	{
		t_list	*n = l->next;

		free(l);
		l = n;
	}
}

void	ft_list_foreach_if(t_list *begin_list, void (*f)(void *), void *data_ref, int (*cmp)());

static void	put(void *data)
{
	printf("f(%s) ", (char *)data);
}

/* the first input is the reference */
int	main(int argc, char **argv)
{
	INPUTS("b", "a", "b", "c", "b");
	t_list	*l = from(n_in - 1, in + 1);

	print("", l);
	printf("equal to %s: ", in[0]);
	ft_list_foreach_if(l, put, in[0], strcmp);
	printf("\n");
	release(l);
	return (0);
}
